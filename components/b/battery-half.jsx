import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/flen3tbdj.css';
import '../../css/p/p5bhs7b7r.css';
import '../../css/h/h0kmdda3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="flen3tbdj"><rect class="p5bhs7b7r"/><path class="h0kmdda3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"codex:battery-half"} {...others} />);
}

export default Component;
