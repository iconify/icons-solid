import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fyzxgbbwv.css';
import '../../css/o/o2ts8p82p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fyzxgbbwv"/><path class="o2ts8p82p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:forward"} {...others} />);
}

export default Component;
