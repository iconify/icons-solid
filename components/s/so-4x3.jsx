import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qbel1qb-p.css';
import '../../css/g/g2tkcgboe.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="qbel1qb-p"/><path class="g2tkcgboe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:so-4x3"} {...others} />);
}

export default Component;
