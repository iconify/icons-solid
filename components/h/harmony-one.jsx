import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/u/uwh_9acrr.css';
import '../../css/d/d522cgbqn.css';
import '../../css/g/go7kztb_w.css';
import '../../css/f/fumxh50rl.css';
import '../../css/o/oz0n_cdyg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="uwh_9acrr"/><path class="d522cgbqn"/><path class="go7kztb_w"/><path class="fumxh50rl"/><path class="oz0n_cdyg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:harmony-one"} {...others} />);
}

export default Component;
