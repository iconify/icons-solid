import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lv2v9yoxf.css';
import '../../css/a/aerxhgbpi.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="lv2v9yoxf"/><path class="aerxhgbpi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:folder-box-filled"} {...others} />);
}

export default Component;
