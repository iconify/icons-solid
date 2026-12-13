import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/st41tsbne.css';
import '../../css/s/sg-i840am.css';
import '../../css/s/sbelrwylu.css';
import '../../css/a/ao7celbox.css';
import '../../css/y/yii735b7a.css';
import '../../css/p/plluwgcoc.css';
import '../../css/y/yt44kzblp.css';
import '../../css/j/jote71caf.css';
import '../../css/b/bvfy2acwx.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="st41tsbne"/><path class="sg-i840am"/><path class="sbelrwylu"/><path class="ao7celbox"/><path class="yii735b7a"/><path class="plluwgcoc"/><path class="yt44kzblp"/><path class="jote71caf"/><path class="bvfy2acwx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:xarray-wordmark"} {...others} />);
}

export default Component;
