import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/ne6qvg6tg.css';
import '../../css/s/sqyv0rbqp.css';
import '../../css/a/a9_u9nbpw.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="ne6qvg6tg"/><path class="sqyv0rbqp"/><path class="a9_u9nbpw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ax-4x3"} {...others} />);
}

export default Component;
