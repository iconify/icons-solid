import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mtunu7bcc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ad6lx3bwj.css';
import '../../css/a/a8w3p5b2i.css';
import '../../css/h/hf52j2cca.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mtunu7bcc secondary"/><g class="dt0cm9dhy primary"><path class="ad6lx3bwj"/><path class="a8w3p5b2i"/><path class="hf52j2cca"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:print-landscape-long-duo"} {...others} />);
}

export default Component;
