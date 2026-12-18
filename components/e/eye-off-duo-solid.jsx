import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/c/cpt00lb1h.css';
import '../../css/r/rcvzy86sz.css';
import '../../css/x/xb8tqqbbt.css';
import '../../css/v/v_douhbzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="cpt00lb1h"/><path class="rcvzy86sz"/><path class="xb8tqqbbt"/></g><path class="v_douhbzr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eye-off-duo-solid"} {...others} />);
}

export default Component;
