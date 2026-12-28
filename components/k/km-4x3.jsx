import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/brqy3ac2d.css';
import '../../css/a/aobijxokk.css';
import '../../css/i/il17yn94m.css';
import '../../css/f/fa2guj9ad.css';
import '../../css/e/eoc4lwb2o.css';
import '../../css/f/fdnnzczxk.css';
import '../../css/k/k25n7pbbs.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="brqy3ac2d"/><path class="aobijxokk"/><path class="il17yn94m"/><path class="fa2guj9ad"/><path class="eoc4lwb2o"/><path class="fdnnzczxk"/><path class="k25n7pbbs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:km-4x3"} {...others} />);
}

export default Component;
