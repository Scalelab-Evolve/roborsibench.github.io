const $ = id => document.getElementById(id);
const regions = {
  Supermarket: {
    image:'shelf', defaultTask:'C2',
    tasks:['Retrieve a drink','Sort misplaced drinks','Restock the shelf','Transfer a crate','Scan at checkout','Retrieve drinks across shelves','Rotate dated stock','Scan inventory','Find a dated product','Open freezer'],
    parents:['','','','','','A1 A2','A3','A2 A3 A4 A5','B1 B2','B1 B3'],
    goals:['Lift the specified drink from its shelf region and hold it outside the cabinet.','Return the misplaced drink to the shelf holding the same type.','Move the bag behind the empty slot into the front row.','Carry the crate between counters and set it down with both arms.','Scan the item and place it in the checkout box.','Find and retrieve a named drink across different shelf heights and depths.','Move older stock to the front using the printed dates.','Move through the aisle with a scanner and read three product barcodes.','Locate the product with the requested date and restore any displaced stock.','Open the closed freezer door, retrieve the designated drink and hold it steady.']
  },
  Kitchen: {
    image:'kitchen-bimanual',defaultTask:'B2',
    tasks:['Place an ingredient','Hang a mug','Retrieve a spice','Carry a pot','Pour potatoes','Search drawers','Swap pots','Make coffee','Prepare frying','Clear dishes'],
    parents:['','','','','','A2 A3 A4','A4 A1','A2 A5','B1 B2 B3','B1 B3'],
    goals:['Place the requested ingredient on the cutting board.','Hang a mug securely by its handle.','Retrieve a specified item and close the drawer.','Carry a pot to the designated burner with both hands.','Tip the potatoes into the target bowl.','Find a requested item among three drawers.','Exchange the positions of two pots using one trivet.','Take a mug from the rack and transfer a spoonful of coffee beans.','Retrieve oil, pour it into the pan and move the ingredients to the stove.','Empty and stow the dishes around the sink.']
  },
  'Biological Laboratory': {
    image:'lab',defaultTask:'C1',
    tasks:['Pick a designated tube','Turn a tube cap','Single aspiration','Close the cycler','Set the mixer','Rearrange tubes','Sample tubes','Balance the centrifuge','Mix and return a tube','Cycler to centrifuge'],
    parents:['','','','','','A1','A1 A2 A3','A4 A5','B1 B2 B3','B2 B3'],
    goals:['Lift the target tube while keeping its neighbors upright.','Manipulate the cap while the tube stays in its holder.','Coordinate the tube and pipette for the specified simulated task.','Close and latch the instrument lid.','Use the panel to select the requested settings.','Reorder labeled tubes in the designated rack slots.','Coordinate tools across the specified source and destination tubes.','Place the assigned tubes in a balanced configuration.','Respond to the completion event and return the tube to its rack.','Coordinate two instruments under an event-triggered deadline.']
  }
};
const ids=['A1','A2','A3','A4','A5','B1','B2','B3','C1','C2'];
const tiers={A:'Foundational',B:'Extended',C:'Compositional'};
const agentNames=['ASPIRE','RATs','EmbodiedEvo','RPent','R²SI'];
const criteria={
  Supermarket:[
    'Grasp the designated drink, clear the cabinet front and maintain the hold. Product protection contributes separately to progress.',
    'Return the misplaced drink to the correct shelf region, release it and maintain stability for 20 physics steps.',
    'Bring the bag behind the gap forward, release it in the target slot and maintain stability for 20 physics steps.',
    'Carry the crate with both hands, release it onto counter B and leave it stable for 15 physics steps.',
    'Decode the specified product, return the scanner to its dock, transfer the product and leave it stable inside the box.',
    'Retrieve the correct brand beyond the cabinet front and maintain the grasp for 20 physics steps.',
    'Place the two oldest bags in front, keep all four upright on the shelf and maintain the final arrangement for 20 physics steps.',
    'Decode all three target barcodes and maintain a stable hold on the scanner for 20 physics steps.',
    'Keep the named, correctly dated product held clear of the shelf. For a rear target, return and release the front item at its original pose.',
    'Contact the handle, rotate the door in its opening direction past 72 degrees, grasp the requested drink and hold it fully outside.'
  ],
  Kitchen:[
    'Lift the requested ingredient and release it entirely inside the usable cutting-board area.',
    'Thread a rack peg through the handle and leave the released mug stable on that peg for at least 20 physics steps.',
    'Open the middle drawer, remove the requested item, leave it stable on the counter and close the drawer.',
    'Maintain contact with opposite handles during transport, release the pot and leave it stable on the requested burner.',
    'Transfer the potatoes into the destination bowl, return the empty source bowl and release both bowls in stable poses.',
    'Open the drawer containing the target, grasp and remove the item, then release it stably on the counter.',
    'Use the trivet as the intermediate support and release each pot stably at the required stages of the swap.',
    'Place the mug upright on the coaster, lift and tip the scoop and deposit the required quantity of beans.',
    'Retrieve the oil, deliver the required fraction into the pan, add the steak and leave the pan stable on the near burner.',
    'Empty and stow all five items, with dishes in the draining area and the two mugs hanging on separate pegs.'
  ],
  'Biological Laboratory':[
    'Hold the specified tube entirely clear of its rack while the other tubes stay upright in their original slots.',
    'Complete the instructed cap motion with the tube seated and the final tube and cap stable.',
    'The verifier checks the designated tube, the requested tool action and final clearance.',
    'Latch the instrument lid before completing the knob motion and leave the mechanism stable.',
    'Match the requested panel settings and release the controls with stable readings.',
    'Place the instructed tubes stably in their target slots and keep the remaining tubes in place.',
    'The verifier scores the instructed tool-use sequence and the final capped tubes in the rack.',
    'The verifier checks the instructed loading configuration, stable closure and instrument start.',
    'Retrieve the tube within the simulation-time window after completion and return it upright and stable to its original slot.',
    'The verifier checks the timed lid operation, the instructed transfer, balanced placement and instrument start.'
  ]
};
function ancestors(world,id){
  const found=new Set();
  function visit(t){for(const p of regions[world].parents[ids.indexOf(t)].split(' ').filter(Boolean)){if(!found.has(p)){found.add(p);visit(p)}}}
  visit(id);return [...found].sort();
}
const evidence=Promise.resolve({});
window.RoboExamCatalog={regions,ids,tiers,criteria,agentNames,ancestors,evidence};
