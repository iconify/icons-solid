import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/v/v6kl_2bdt.css';
import '../../css/b/b5xdpxbsc.css';
import '../../css/f/f2el4db6m.css';
import '../../css/r/rz_fjsbrj.css';
import '../../css/a/akpa90bnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="v6kl_2bdt"/><path class="b5xdpxbsc"/><path class="f2el4db6m"/><path class="rz_fjsbrj"/><path class="akpa90bnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:moped-duotone"} {...others} />);
}

export default Component;
