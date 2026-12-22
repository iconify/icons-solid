import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/smo9e9dvr.css';
import '../../css/l/layzcbckr.css';
import '../../css/b/bgac1f98b.css';
import '../../css/g/gkuuhq0bg.css';
import '../../css/g/g5y7vzq2b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="smo9e9dvr"/><path class="layzcbckr"/><path class="bgac1f98b"/><path class="gkuuhq0bg"/><path class="g5y7vzq2b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:container"} {...others} />);
}

export default Component;
