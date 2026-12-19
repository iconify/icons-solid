import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n9r_1_bed.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n9r_1_bed"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:large-language-model-audio"} {...others} />);
}

export default Component;
