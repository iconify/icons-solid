import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nwl9isn6i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nwl9isn6i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:table-border-sheet-all"} {...others} />);
}

export default Component;
