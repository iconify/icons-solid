import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lj9cul0xg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lj9cul0xg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:chart-boxplot"} {...others} />);
}

export default Component;
