import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ucw7jpdpj.css';
import '../../css/u/uwcazs59u.css';
import '../../css/n/npxl4lbir.css';
import '../../css/m/meoop106a.css';
import '../../css/v/vnwuv9b-g.css';
import '../../css/s/seqy669in.css';
import '../../css/y/ywwroma1z.css';
import '../../css/s/s5pgp9bnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ucw7jpdpj"/><path class="ucw7jpdpj"/><path class="uwcazs59u"/><path class="npxl4lbir"/><path class="meoop106a"/><path class="vnwuv9b-g"/><path class="seqy669in"/><path class="ywwroma1z"/><path class="s5pgp9bnq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mic-duotone"} {...others} />);
}

export default Component;
