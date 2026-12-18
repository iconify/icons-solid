import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/w/wr3vi7nnv.css';
import '../../css/i/ijfmy292l.css';
import '../../css/b/bk16vgbgh.css';
import '../../css/t/teh44yeos.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGTVQfMdyH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="wr3vi7nnv"/></mask></defs><g mask="url(#SVGTVQfMdyH)"><path class="ijfmy292l"/></g><g mask="url(#SVGTVQfMdyH)"><path class="bk16vgbgh"/></g><path class="teh44yeos"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dna-off"} {...others} />);
}

export default Component;
