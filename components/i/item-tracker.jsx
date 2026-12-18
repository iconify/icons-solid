import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jot967bog.css';
import '../../css/q/q3fu18byt.css';
import '../../css/n/n5zs5v8jv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jot967bog"/><path class="q3fu18byt"/><path class="n5zs5v8jv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:item-tracker"} {...others} />);
}

export default Component;
