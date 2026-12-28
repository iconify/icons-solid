import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a48aufn_p.css';
import '../../css/c/cygvh8b5n.css';
import '../../css/g/giujdsbvp.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="a48aufn_p"/><path class="cygvh8b5n"/><path class="giujdsbvp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:squid"} {...others} />);
}

export default Component;
