import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/i/ignl1hnpw.css';
import '../../css/j/jcszqrmru.css';
import '../../css/e/eprf9dpbj.css';
import '../../css/z/z-v30t5vv.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="ignl1hnpw"/><path class="jcszqrmru"/></g><path class="eprf9dpbj"/><path class="z-v30t5vv"/><path class="b84i6sbup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-circle-duotone"} {...others} />);
}

export default Component;
