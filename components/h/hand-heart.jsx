import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/bs2jrgb_p.css';
import '../../css/t/twva-klrc.css';
import '../../css/c/czjpmrb8r.css';
import '../../css/f/fptcz-kjf.css';
import '../../css/l/ljpswqdym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="bs2jrgb_p wm-shadow"/><path class="twva-klrc wm-shadow"/><path class="czjpmrb8r"/><path class="fptcz-kjf"/><path class="ljpswqdym"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:hand-heart"} {...others} />);
}

export default Component;
