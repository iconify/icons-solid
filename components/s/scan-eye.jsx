import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bfc7-z6xy.css';
import '../../css/g/gn2c61bkj.css';
import '../../css/u/ufwo7fbjo.css';
import '../../css/b/bzih-_9ef.css';
import '../../css/r/rhjzvcbbq.css';
import '../../css/b/bk4jwabmz.css';
import '../../css/e/eb5ah1r2g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="bfc7-z6xy"/><path class="gn2c61bkj"/><path class="ufwo7fbjo"/><path class="bzih-_9ef"/><path class="rhjzvcbbq"/><path class="bk4jwabmz"/><path class="eb5ah1r2g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:scan-eye"} {...others} />);
}

export default Component;
