import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p5gw4-bye.css';
import '../../css/l/l9km9eb5n.css';
import '../../css/u/uh-mukb5h.css';
import '../../css/r/r-5cqhvbu.css';
import '../../css/c/cen6y_bgg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p5gw4-bye"/><path class="l9km9eb5n"/><path class="uh-mukb5h"/><path class="r-5cqhvbu"/><path class="cen6y_bgg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:diagram-flow-vertical"} {...others} />);
}

export default Component;
