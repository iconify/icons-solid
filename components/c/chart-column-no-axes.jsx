import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m0lvwxbrp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m0lvwxbrp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:chart-column-no-axes"} {...others} />);
}

export default Component;
