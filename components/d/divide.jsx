import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/htup0e7jo.css';
import '../../css/k/k_8155bdh.css';
import '../../css/j/j3m7rrvys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="htup0e7jo"/><path class="k_8155bdh"/><path class="j3m7rrvys"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:divide"} {...others} />);
}

export default Component;
