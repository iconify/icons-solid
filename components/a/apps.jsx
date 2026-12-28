import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vc1f923gj.css';
import '../../css/o/osx40nbyh.css';
import '../../css/q/qw10e1bnv.css';
import '../../css/c/cdjrxib2u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vc1f923gj"/><path class="osx40nbyh"/><path class="qw10e1bnv"/><path class="cdjrxib2u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:apps"} {...others} />);
}

export default Component;
