import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pkbqzlbqk.css';
import '../../css/j/j0flymb3l.css';
import '../../css/r/r3af1abja.css';
import '../../css/c/c3grx6erg.css';
import '../../css/o/ozbl8eboz.css';
import '../../css/u/u30zjewvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pkbqzlbqk"/><path class="j0flymb3l"/><path class="r3af1abja"/><path class="c3grx6erg"/><path class="ozbl8eboz"/><path class="u30zjewvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:siren"} {...others} />);
}

export default Component;
