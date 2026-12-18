import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ng0yuw1gk.css';
import '../../css/b/b31pp6klw.css';
import '../../css/f/f0o2kxb_j.css';
import '../../css/t/tfwklnb4k.css';
import '../../css/b/bpnpvac6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ng0yuw1gk"/><rect class="b31pp6klw"/><path class="f0o2kxb_j"/><circle class="tfwklnb4k"/><circle class="bpnpvac6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:potion"} {...others} />);
}

export default Component;
