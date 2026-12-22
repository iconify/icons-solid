import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/hy4bqtl8s.css';
import '../../css/g/g7liyfb6o.css';
import '../../css/k/k855fccup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="hy4bqtl8s"/><path class="g7liyfb6o"/><path class="k855fccup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-plus-corner"} {...others} />);
}

export default Component;
