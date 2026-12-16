import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gldckns9n.css';
import '../../css/z/za13u6bkc.css';
import '../../css/l/lnjquwdbw.css';
import '../../css/f/fsns7cr2f.css';
import '../../css/z/zchqyrbqb.css';
import '../../css/k/kicie6n6f.css';
import '../../css/y/yjdzeu7rd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gldckns9n wm-shadow"/><path class="za13u6bkc"/><path class="lnjquwdbw"/><path class="fsns7cr2f"/><path class="zchqyrbqb"/><path class="kicie6n6f wm-shine"/><path class="yjdzeu7rd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:arrow-big-left"} {...others} />);
}

export default Component;
