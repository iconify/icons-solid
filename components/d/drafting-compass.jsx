import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jl6x3gb1o.css';
import '../../css/b/bwtkhqg7r.css';
import '../../css/u/uzmaekbbn.css';
import '../../css/t/ttq-ynbiq.css';
import '../../css/u/uc_5--b6o.css';
import '../../css/i/iaye2bj4g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jl6x3gb1o wm-shadow"/><path class="bwtkhqg7r wm-k"/><path class="uzmaekbbn wm-k"/><path class="ttq-ynbiq wm-a"/><path class="uc_5--b6o wm-a"/><path class="iaye2bj4g wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:drafting-compass"} {...others} />);
}

export default Component;
