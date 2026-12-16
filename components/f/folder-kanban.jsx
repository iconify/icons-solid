import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/q/qdeokdb_z.css';
import '../../css/b/bmhca-ble.css';
import '../../css/t/t9u1-acqm.css';
import '../../css/h/h77s5mbpk.css';
import '../../css/q/qzb1vabea.css';
import '../../css/r/rj008q29w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="qdeokdb_z wm-shadow"/><path class="bmhca-ble"/><path class="t9u1-acqm"/><path class="h77s5mbpk"/><path class="qzb1vabea wm-shine"/><path class="rj008q29w wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:folder-kanban"} {...others} />);
}

export default Component;
