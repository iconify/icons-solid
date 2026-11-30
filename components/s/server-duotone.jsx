import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s_75_kkpj.css';
import '../../css/a/asi6h5wiw.css';
import '../../css/m/m8uq34bbl.css';
import '../../css/g/g55iymi6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s_75_kkpj"/><path class="asi6h5wiw"/><path class="s_75_kkpj"/><path class="asi6h5wiw"/><path class="m8uq34bbl"/><path class="g55iymi6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:server-duotone"} {...others} />);
}

export default Component;
