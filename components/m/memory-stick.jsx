import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oqvr5gbhb.css';
import '../../css/a/aspm-o-ep.css';
import '../../css/b/b98c0bw0r.css';
import '../../css/v/v8a_hesvm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oqvr5gbhb"/><path class="aspm-o-ep"/><path class="b98c0bw0r"/><path class="v8a_hesvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:memory-stick"} {...others} />);
}

export default Component;
