import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e1vdylbah.css';
import '../../css/y/y96vk9lhn.css';
import '../../css/f/fq6jgdccl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e1vdylbah"/><path class="y96vk9lhn"/><path class="fq6jgdccl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:full-screen-2"} {...others} />);
}

export default Component;
