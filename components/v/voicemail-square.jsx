import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/b1vlztbvq.css';
import '../../css/z/zabskzbpw.css';
import '../../css/r/r-5nfdzms.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="b1vlztbvq"/><path class="zabskzbpw"/><path class="r-5nfdzms"/><path class="sul8xtbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:voicemail-square"} {...others} />);
}

export default Component;
