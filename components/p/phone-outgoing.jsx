import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y477-pbbl.css';
import '../../css/q/q0fa96kfa.css';
import '../../css/z/zs1yepr6f.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="y477-pbbl"/><path transform="translate(-.664 -.664)scale(1.083)" class="q0fa96kfa"/><path transform="translate(-.664 -.664)scale(1.083)" class="zs1yepr6f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:phone-outgoing"} {...others} />);
}

export default Component;
