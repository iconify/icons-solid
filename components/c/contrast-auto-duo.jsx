import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m_e6k-bzj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jgeo-vbgz.css';
import '../../css/v/vsilldbdk.css';
import '../../css/w/wu67vab_z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m_e6k-bzj secondary"/><g class="dt0cm9dhy primary"><path class="jgeo-vbgz"/><path class="vsilldbdk"/><path class="wu67vab_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:contrast-auto-duo"} {...others} />);
}

export default Component;
