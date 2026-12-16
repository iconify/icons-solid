import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hzp9bvryf.css';
import '../../css/m/mly-tpbih.css';
import '../../css/v/v48mbzbgd.css';
import '../../css/o/o8bxjhbvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="hzp9bvryf"/><path class="mly-tpbih wm-k"/><path class="v48mbzbgd wm-a"/><path class="o8bxjhbvh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:radio-tower"} {...others} />);
}

export default Component;
