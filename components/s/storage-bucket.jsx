import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bedz4cblk.css';
import '../../css/w/w91pjcb-z.css';
import '../../css/g/gmpt2lbtv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bedz4cblk"/><path class="w91pjcb-z"/><path class="gmpt2lbtv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:storage-bucket"} {...others} />);
}

export default Component;
