import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ozb1e9b5q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ozb1e9b5q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:table-insert-row-after"} {...others} />);
}

export default Component;
