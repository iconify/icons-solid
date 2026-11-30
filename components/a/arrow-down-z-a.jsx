import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gx33fob5m.css';
import '../../css/p/p9ryvqbkj.css';
import '../../css/i/i0wn8su2v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gx33fob5m"/><path class="p9ryvqbkj"/><path class="i0wn8su2v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-down-z-a"} {...others} />);
}

export default Component;
