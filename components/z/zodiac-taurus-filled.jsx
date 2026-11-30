import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/amtqnabsa.css';
import '../../css/z/z87mytbwr.css';
import '../../css/i/iubxhh0ze.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="amtqnabsa"/><path class="z87mytbwr"/><path class="iubxhh0ze"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-taurus-filled"} {...others} />);
}

export default Component;
