import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vgfnrcc8l.css';
import '../../css/o/ol6en6bim.css';
import '../../css/x/xjsfynbtp.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="vgfnrcc8l"/><path class="ol6en6bim"/><path transform="matrix(.96688 0 0 .96774 -24.2 -6.3)" class="xjsfynbtp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:aq-4x3"} {...others} />);
}

export default Component;
