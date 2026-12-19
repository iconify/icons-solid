import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y6d85ga4b.css';
import '../../css/t/tn61imb1u.css';
import '../../css/x/xv0g_nlpv.css';
import '../../css/c/ccrlj7hql.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="y6d85ga4b"/><path class="tn61imb1u"/><path class="xv0g_nlpv"/><path class="ccrlj7hql"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:containerd-wordmark"} {...others} />);
}

export default Component;
