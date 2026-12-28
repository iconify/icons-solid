import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/az05crb7g.css';
import '../../css/x/xocoj9bjf.css';
import '../../css/k/k2vlt1baq.css';
import '../../css/j/ju3k4fcdh.css';
import '../../css/f/feerf2bbb.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="az05crb7g"/><path class="xocoj9bjf"/><path class="k2vlt1baq"/><path class="ju3k4fcdh"/><path class="feerf2bbb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:nf-4x3"} {...others} />);
}

export default Component;
