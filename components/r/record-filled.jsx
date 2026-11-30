import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/ms-wgzb1t.css';
import '../../css/d/dl__uubfj.css';
import '../../css/o/o_13kdmbd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ms-wgzb1t"/><path class="dl__uubfj"/><path class="o_13kdmbd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:record-filled"} {...others} />);
}

export default Component;
