import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wvvtt0tjf.css';
import '../../css/x/xmcdaqblf.css';
import '../../css/t/t5ah8rb8w.css';
import '../../css/a/a7hz48v1n.css';
import '../../css/w/wp2iilb3p.css';
import '../../css/p/p0lvmabdd.css';
import '../../css/r/rizs0rq1v.css';
import '../../css/g/gvm6ci52a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow wvvtt0tjf"/><path class="xmcdaqblf"/><path class="t5ah8rb8w"/><path class="a7hz48v1n"/><path class="wp2iilb3p"/><path class="p0lvmabdd wm-shine"/><path class="rizs0rq1v"/><path class="gvm6ci52a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:pretzel"} {...others} />);
}

export default Component;
