import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qyyod59de.css';
import '../../css/x/xwxkenbah.css';
import '../../css/q/q0mbbxgul.css';
import '../../css/u/upw1qlb9a.css';
import '../../css/a/afwulcbgq.css';
import '../../css/n/n5j4tibcg.css';
import '../../css/m/m9w96zbza.css';
import '../../css/g/gq4y45bmo.css';
import '../../css/v/vvudv5ejf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qyyod59de wm-shadow"/><path class="wm-k xwxkenbah"/><path class="q0mbbxgul wm-k"/><path class="upw1qlb9a wm-k"/><path class="afwulcbgq wm-k"/><path class="n5j4tibcg wm-k"/><path class="m9w96zbza wm-shine"/><path class="gq4y45bmo wm-k"/><path class="vvudv5ejf wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:snake"} {...others} />);
}

export default Component;
