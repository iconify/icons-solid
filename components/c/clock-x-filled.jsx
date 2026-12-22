import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w2_x3qbgd.css';
import '../../css/h/hiszw8brf.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="w2_x3qbgd"/><path class="hiszw8brf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:clock-x-filled"} {...others} />);
}

export default Component;
