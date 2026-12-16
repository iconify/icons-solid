import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iid07ybtx.css';
import '../../css/v/vv0lcrbcl.css';
import '../../css/r/rd8ekrbze.css';
import '../../css/j/js11fbthe.css';
import '../../css/m/mbcddrbge.css';
import '../../css/r/r1jcrjvyq.css';
import '../../css/b/bxyd_4bhj.css';
import '../../css/h/hjtd_53tj.css';
import '../../css/v/vjl6o4vlf.css';
import '../../css/d/dn5c416tf.css';
import '../../css/s/stvxcp2uu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="iid07ybtx wm-shadow"/><path class="vv0lcrbcl wm-shadow"/><path class="rd8ekrbze"/><path class="js11fbthe"/><path class="mbcddrbge"/><path class="r1jcrjvyq"/><path class="bxyd_4bhj"/><path class="hjtd_53tj wm-shine"/><path class="vjl6o4vlf wm-shine"/><path class="dn5c416tf"/><path class="stvxcp2uu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:book-heart"} {...others} />);
}

export default Component;
