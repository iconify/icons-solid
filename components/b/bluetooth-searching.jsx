import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rszhwsbgj.css';
import '../../css/a/a8lfowb_c.css';
import '../../css/o/omvtwrb8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rszhwsbgj"/><path class="a8lfowb_c"/><path class="omvtwrb8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bluetooth-searching"} {...others} />);
}

export default Component;
