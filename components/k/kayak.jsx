import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jzsxg-bbi.css';
import '../../css/d/d7fw57bfa.css';
import '../../css/g/gnc6-8zej.css';
import '../../css/n/nqbpn9buw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jzsxg-bbi"/><path class="d7fw57bfa"/><circle class="gnc6-8zej"/><path class="nqbpn9buw wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:kayak"} {...others} />);
}

export default Component;
