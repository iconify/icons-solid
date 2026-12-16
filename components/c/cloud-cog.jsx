import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/ovl8slriy.css';
import '../../css/s/s6zl_834f.css';
import '../../css/a/a5_9ef9ma.css';
import '../../css/l/ly0-lccyt.css';
import '../../css/a/ac-d6l7ee.css';
import '../../css/x/xgsxggbuv.css';
import '../../css/f/frntp8hxb.css';
import '../../css/r/rd699ibkl.css';
import '../../css/g/gqihhvbzg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ovl8slriy"/><path class="s6zl_834f wm-s"/><path class="a5_9ef9ma"/><path class="ly0-lccyt wm-shine"/><path class="ac-d6l7ee wm-k"/><path class="wm-s xgsxggbuv"/><path class="frntp8hxb"/><path class="rd699ibkl"/><path class="gqihhvbzg wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cloud-cog"} {...others} />);
}

export default Component;
