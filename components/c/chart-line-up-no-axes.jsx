import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p_zj6lb6b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p_zj6lb6b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:chart-line-up-no-axes"} {...others} />);
}

export default Component;
