import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z2gqi5bib.css';
import '../../css/m/mgd4sob6o.css';
import '../../css/z/zlvhq6yvl.css';
import '../../css/a/aphfkpbov.css';
import '../../css/h/hq8zu9sqs.css';
import '../../css/k/k9o8jfbfw.css';
import '../../css/j/j8nn79b7b.css';
import '../../css/r/rfzu42b-n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow z2gqi5bib"/><path class="mgd4sob6o wm-k"/><path class="wm-k zlvhq6yvl"/><path class="aphfkpbov wm-k"/><path class="hq8zu9sqs wm-k"/><path class="k9o8jfbfw wm-shine"/><path class="j8nn79b7b wm-k"/><path class="rfzu42b-n wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:boxing-glove"} {...others} />);
}

export default Component;
