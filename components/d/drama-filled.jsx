import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eq8adsg0j.css';
import '../../css/z/zw8sw33xh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eq8adsg0j"/><path clip-rule="evenodd" class="zw8sw33xh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:drama-filled"} {...others} />);
}

export default Component;
