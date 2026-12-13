import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rkjulacva.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/idcy18b1a.css';
import '../../css/s/s3azmuboo.css';
import '../../css/b/beipi3i_n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rkjulacva secondary"/><g class="dt0cm9dhy primary"><path class="idcy18b1a"/><path class="s3azmuboo"/><path class="beipi3i_n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:python-duo"} {...others} />);
}

export default Component;
