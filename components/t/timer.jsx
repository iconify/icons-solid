import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n4cj5g5he.css';
import '../../css/m/m66qwhbzk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n4cj5g5he"/><circle class="m66qwhbzk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:timer"} {...others} />);
}

export default Component;
